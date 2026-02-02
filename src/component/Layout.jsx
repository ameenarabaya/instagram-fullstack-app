import { useContext, useEffect } from "react";
import IconsSide from "./IconsSide";
import { Outlet } from "react-router-dom";
import { Box, Grid } from "@mui/material";

import axios from "axios";
import { PostContext } from "./context";

export default function Layout() {

  let { setMyUser } = useContext(PostContext);
  let myid = localStorage.getItem("id");
  useEffect(() => {
    axios
      .get("https://instagram-cloneapi.onrender.com/users")
      .then((response) => {
        setMyUser(response.data.users.filter((e) => e._id === myid)[0]);
      })
      .catch((error) => console.log(error));
  });
  return (
    <Box sx={{ width: "100%" }}>
      <Grid container rowSpacing={0} columnSpacing={0}>
        <Grid sx={{ position: "relative" }} item xs={2}>
          <IconsSide />
        </Grid>
        <Grid item xs={10}>
          <Outlet></Outlet>
        </Grid>
      </Grid>
    </Box>
  );
}
