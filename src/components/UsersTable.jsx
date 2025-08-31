import React, { useEffect, useState, useCallback } from "react";
import {
  Avatar,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Typography,
  Paper,
} from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon } from "@mui/icons-material";
import axios from "axios";
import { debounce } from "lodash";

const api = axios.create({ baseURL: "http://localhost:5000/api" });
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("accessToken");
  if (token) cfg.headers["Authorization"] = `Bearer ${token}`;
  return cfg;
});

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [rowCount, setRowCount] = useState(0);
  const [search, setSearch] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [editUser, setEditUser] = useState(null);
  const [error, setError] = useState("");

  const fetchUsers = useCallback(
    debounce(async (searchValue, pageNum, size) => {
      try {
        setError("");
        const { data } = await api.get("/users", {
          params: { page: pageNum + 1, size, search: searchValue },
        });
        setUsers(data.items || []);
        setRowCount(data.total || 0);
      } catch (err) {
        setError("Failed to fetch users.");
        console.error(err);
      }
    }, 500),
    []
  );

  useEffect(() => {
    fetchUsers(search, page, pageSize);
  }, [fetchUsers, page, pageSize, search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      fetchUsers(search, page, pageSize);
    } catch (err) {
      setError("Failed to delete user.");
      console.error(err);
    }
  };

  const handleAddUser = async () => {
    if (!newUser.name || !newUser.email) {
      setError("Please fill all fields!");
      return;
    }
    try {
      await api.post("/users", newUser);
      setOpenAdd(false);
      setNewUser({ name: "", email: "" });
      fetchUsers(search, page, pageSize);
    } catch (err) {
      setError("Failed to add user.");
      console.error(err);
    }
  };

  const handleEditUser = async () => {
    if (!editUser.name || !editUser.email) {
      setError("Please fill all fields!");
      return;
    }
    try {
      await api.put(`/users/${editUser.id}`, editUser);
      setEditUser(null);
      fetchUsers(search, page, pageSize);
    } catch (err) {
      setError("Failed to update user.");
      console.error(err);
    }
  };

  const columns = [
    {
      field: "profileImage",
      headerName: "Profile",
      width: 80,
      renderCell: ({ row }) => (
        <Avatar src={row.profileImage}>{row.email[0]?.toUpperCase() || "U"}</Avatar>
      ),
      sortable: false,
      filterable: false,
    },
    { field: "name", headerName: "Name", flex: 1, minWidth: 150 },
    { field: "email", headerName: "Email", flex: 1, minWidth: 200 },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1}>
          <IconButton color="primary" size="small" onClick={() => setEditUser(row)}>
            <EditIcon />
          </IconButton>
          <IconButton color="error" size="small" onClick={() => handleDelete(row.id)}>
            <DeleteIcon />
          </IconButton>
        </Stack>
      ),
      sortable: false,
      filterable: false,
    },
  ];

  return (
    <>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <TextField
          size="small"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: { xs: "100%", md: 300 }, bgcolor: "background.paper", borderRadius: 1 }}
        />
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenAdd(true)}>
          Add User
        </Button>
      </Stack>

      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}

      <Paper elevation={3} sx={{ width: "100%", overflowX: "auto" }}>
     
  
<DataGrid
  rows={users.map((u) => ({ ...u, id: u.id }))}
  columns={columns}
  page={page}
  pageSize={pageSize}
  rowsPerPageOptions={[5, 10, 20]}
  rowCount={rowCount}
  paginationMode="server"
  onPageChange={(newPage) => setPage(newPage)}
  onPageSizeChange={(newSize) => setPageSize(newSize)}
  loading={!users.length}
/>


      </Paper>

    
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} fullWidth maxWidth="xs">
        <DialogTitle>Add User</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Name"
              fullWidth
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
            <TextField
              label="Email"
              fullWidth
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddUser}>Add</Button>
        </DialogActions>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={!!editUser} onClose={() => setEditUser(null)} fullWidth maxWidth="xs">
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Name"
              fullWidth
              value={editUser?.name || ""}
              onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
            />
            <TextField
              label="Email"
              fullWidth
              value={editUser?.email || ""}
              onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditUser(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleEditUser}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
