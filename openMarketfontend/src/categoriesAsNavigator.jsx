import React from 'react'
import { NavLink } from 'react-router-dom'
import categoryiesService from './services/categoriesService'
import { Box } from '@mui/material'



const Categories = () => {
  const [categoriesFromDB, setCategoriesFromDB] = React.useState([])

  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryiesService.getCategories()
        setCategoriesFromDB(data)
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }
    fetchCategories()
  }, [])

  return (
    <Box>
      {categoriesFromDB.map(category => (
        <NavLink
  key={category._id}
  to={`/category/${category.id}`}
  style={({ isActive }) => ({
    textDecoration: 'none',
    padding: '2px 12px',
    borderRadius: '6px',
    fontWeight: isActive ? 'bold' : 'normal',
    backgroundColor: isActive ? 'rgba(220, 220, 220, 0.4)' : 'transparent',
    transition: '0.3s'
  })}
>
          {category.name}
        </NavLink>
      ))}

    </Box>
  )
}

export default Categories