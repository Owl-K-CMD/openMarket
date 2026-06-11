import React from 'react'
import commoditiesService from '../services/commoditiesServices'
import categoriesService from '../services/categoriesService'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import { VendorAuthContext } from '../context/vendorAuthContext'

const AddNewComodities = () => {
  const { vendor } = React.useContext(VendorAuthContext)

    if (!vendor) {
    return <Typography>Loading vendor information...</Typography>
  }
  const [categories, setCategories] = React.useState([])
  const [attributes, setAttributes] = React.useState({})
  const [categoryAttributes, setCategoryAttributes] = React.useState([])


const [formData, setFormData] = React.useState({
  title: '',
  description: '',
  unitPrice: '',
  categoryId: '',
  images: [],
  stock: ''
});

React.useEffect(() => {
  const fetchCategories = async() => {
    try {
    const res = await categoriesService.getCategories()
    setCategories(res)
    } catch (error) {
      console.error('Error fetching categories:', error)
      setCategories([])
    }
  }
  fetchCategories()
}, [])

const handleCategoryChange = (e) => {
  const categoryId = e.target.value

  setFormData(prev => ({
    ...prev,
    categoryId
  }))

  const category = categories.find(c => String(c._id) === String(categoryId))

  if (category) {
    setCategoryAttributes(category.attributes)
  }
}

const handleAddNewCommodities = async(e) => {
  e.preventDefault()

  const data = new FormData()

  data.append('title', formData.title)
  data.append('description', formData.description)
  data.append('unitPrice', formData.unitPrice)
  data.append('categoryId', formData.categoryId)

  data.append('vendor', vendor.id);
  data.append("attributes", JSON.stringify(attributes))
  data.append("stock", formData.stock)

    if (formData.images.length > 0) {
    formData.images.forEach((image) => {
      data.append('images', image);
    });
  }

  try {
    const response = await commoditiesService.addCommodity(data)
    alert('Commodity added successfully!')
        setFormData({
      title: '',
      description: '',
      unitPrice: '',
      categoryId: '',
      images: []
    });

    setAttributes({});
    setCategoryAttributes([]);
  } catch (error) {
    console.error('Error adding commodity:', error)
    if (error.response) {
      console.error('Response status:', error.response.status)
      console.error('Response headers:', error.response.headers)
      console.error('Error:', error.response.data.message)
      console.error('Response data:', error.response.data)
    }
  }
}
  
  const handleChange = (e) => {
  const { name, value, files } = e.target;

  if (name === "images") {
const newFiles = Array.from(files);

setFormData((prev) => {
  const existingNames = prev.images.map(f => f.name);

  const filtered = newFiles.filter(f => !existingNames.includes(f.name));

  return {
    ...prev,
    images: [...prev.images, ...filtered]
  };
});
  } else {
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }
};
  return (
    <Box sx={{ p: 2 }}>
    <Box
    component="form" onSubmit={handleAddNewCommodities}
    sx={{ '& > :not(style)': { m: 1, width: '100%' } }}
    noValidate
    autoComplete="off"
  >
    {categoryAttributes?.length > 0 && categoryAttributes.map(attr => (
  <TextField key={attr.name} label={attr.name} name={attr.name} onChange={(e) => {
      setAttributes(prev => ({
        ...prev,
        [attr.name]: e.target.value
      }))
    }}
  />
))}
    <TextField id="standard-basic" label="Enter Name" variant="standard" name="title" onChange={handleChange} />
    <TextField id="standard-basic" label="Enter Description" variant="standard" name="description" onChange={handleChange} />
    <TextField id="standard-basic" label="Enter Price" variant="standard" name="unitPrice" onChange={handleChange} />
    <TextField id="standard-basic" label="Your Stock" variant="standard" name="stock" onChange={handleChange} />
    <select name="categoryId" onChange={handleCategoryChange}>
  <option>Select category</option>
            {categories && categories.length > 0 ? (
            categories.map(cat => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))
          ) : (
            <option disabled>Loading categories...</option>
          )}
        </select>

    <input
    multiple
  accept="image/*"
  style={{ display: 'none' }}
  id="image"
  name="images"
  type="file"
  onChange={handleChange}
/>

<label htmlFor="image">
  <Button variant="contained" component="span">
    Upload image
  </Button>
  <span>
  {formData.images.length > 0
    ? formData.images.map((img) => img.name).join(', ')
    : 'No file chosen'}
</span>
</label>
    <Button type="submit" variant="contained">Add Commodity</Button>
  </Box>
    </Box>
  )
}

export default AddNewComodities