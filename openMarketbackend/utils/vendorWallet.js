const vendorWallet = require("../models/vendorWallet");
const PlatformEarning = require("../models/platformEarning");
const PLATFORM_FEE_PERCENTAGE = 0.1; // 10% platform fee

const creditVendorWallet = async (order) => {
  try {
    let wallet = await vendorWallet.findOne({ vendor: order.vendor });

    if (!wallet) {
      wallet = await vendorWallet.create({ vendor: order.vendor, balance: 0 });
    }

    const totalAmount = order.totalAmount;

    const platformFee = totalAmount * PLATFORM_FEE_PERCENTAGE;
    const amountToCredit = totalAmount - platformFee;

    wallet.balance += amountToCredit;

    const existingTransaction = wallet.transactions.find(
      (tx) => tx.order.toString() === order._id.toString(),
    );
    if (existingTransaction) {
      console.warn(
        `Transaction for order ${order._id} already exists in wallet. Skipping duplicate entry.`,
      );
      return;
    }

    wallet.transactions.push({
      order: order._id,
      flutterwaveTransactionId: order.transactionId,
      amount: totalAmount,
      type: "credit",
      status: "completed",
      paymentStatus: "successful",
      createdAt: new Date(),
      meta: {
        amountToCredit,
        platformFee,
      },
    });
    console.log(
      `Credited ${amountToCredit} to vendor ${order.vendor}. Platform fee: ${platformFee}`,
    );
    await wallet.save();
    await PlatformEarning.create({
      amount: platformFee,
      order: order._id,
    });
  } catch (err) {
    console.error("Error crediting vendor wallet:", err);
  }
};

module.exports = { creditVendorWallet };
