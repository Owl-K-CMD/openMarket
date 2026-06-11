const mongoose = require("mongoose");

const attributeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, required: true }
  },
  { _id: false }
);

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true},
  description: { type: String, required: true },
  attributes: {
    type: [attributeSchema],
    default: []
  }
});
categorySchema.index({ name: 1 });


categorySchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  }
})
module.exports = mongoose.model("Category", categorySchema);