
import { TextField, Typography, Box, Button, Paper, FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from "axios";
import { toast } from 'react-toastify';
import { baseUrl } from '../api';

export default function Edit() {
  //const params=useParams();
  //console.log(params);
  const {id}=useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const fetchSingleExpense=async()=>{
    try {
      const res=await axios.get(`${baseUrl}/api/expense/view/${id}`,formData);
      //console.log(res.data);
      if (res.data.success) {
        setFormData(res.data.expenseDetails);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(()=>{
    fetchSingleExpense();
  },[])
  //console.log(formData);
  const handleSubmit = async () => {
    // console.log(formData);
    setIsLoading(true);
    //console.log(res);

    try {
      const res = await axios.put(`${baseUrl}/api/expense/edit/${id}`, formData);

      if (res.data.success) {
        toast.success(res.data.message);
        setTimeout(() => {
          navigate("/");
        }, 2000);
      } else {
        toast.error(res.data.message);


      }

    } catch (error) {
      console.log(error)
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 2000)
    }
  };
  return (
    <Box sx={{backgroundColor:"pink"}}>
      <Box sx={{ textAlign: "center" }}>
        <Typography variant='h4'>Add Expense details</Typography>
        <Box sx={{ backgroundColor: "", p: 4, display: "flex", justifyContent: "center", alignItems: "center" }} />

        <Paper sx={{ width: "70%", p: 3 }}>
          <TextField
            value={formData.title}
            fullWidth
            onChange={(e) => setFormData({ ...formData, title: e.target.value })
            }
            label="Enter expense title"
            placeholder="Expense title here"
            sx={{ mb: 2 }} />
          <TextField
            value={formData.amount}
            type="number"
            fullWidth
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            label="Enter expense amount"
            placeholder="Expense amount here"
            sx={{ mb: 2 }} />
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Select the expense category</InputLabel>
            <Select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              //value={age}
              label="Select the expense category"
              //onChange={handleChange}
              sx={{ mb: 2 }}
            >
              <MenuItem value={"Transport"}>Transport</MenuItem>
              <MenuItem value={"Food"}>Food</MenuItem>
              <MenuItem value={"Other"}>Other</MenuItem>
            </Select>
          </FormControl>
          <Button
            onClick={handleSubmit}
            loading={isLoading}
             sx={{ mb: 1 }} color="secondary" variant="contained" fullWidth>Submit</Button>
          <Button sx={{ mb: 1 }} color="secondary" variant="outlined"component={Link} to="/"
            fullWidth>View Entries</Button>
          <Button sx={{ mb: 1 }} color="secondary" variant="outlined"
            fullWidth>Clear Entries</Button>
        </Paper>
      </Box> </Box>
  )
}
