import {
  Avatar,
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { AiFillLock } from "react-icons/ai";

import React, { useState } from "react";
import TabProfile from "../Profile/TabProfile.jsx";
import { useParams } from "react-router-dom";
import axios from "axios";

  import UserProfilePosts from "./UserProfilePosts.jsx";
   export default function UserProfile() {
  let [myUser, setMyUser] = React.useState();
  const [loading, setLoading] = useState(true);
  let { UserId } = useParams();


  console.log(UserId);
  async function fetchData() {
    await axios
      .get(`https://instagram-cloneapi.onrender.com/users/${UserId}`)
      .then((response) => {
        console.log(response.data);
        setMyUser(response.data.user);
        setLoading(false);
      })
      .catch((error) => console.log("error"));
  }

  React.useEffect(() => {
    fetchData();
  }, []);
  return (
    <Container sx={{ bgcolor: "black", color: "white", width: "950px" }}>
      {loading ? (
        <span class="loader"></span>
      ) : (
        <>
          <Box sx={{ borderBottom: "1px solid #ffffff38" }}>
            <Stack
              spacing={5}
              sx={{
                marginTop: 5,
                justifyContent: "center",
                alignItems: "center",
              }}
              direction={"row"}
            >
              <Avatar
                sx={{ border: "1px solid white", width: 120, height: 120 }}
                alt="Remy Sharp"
                src={myUser.avatar}
              />
              <Stack
                spacing={2}
                direction={"row"}
                sx={{ alignItems: "center" }}
              >
                <Typography
                  sx={{ fontWeight: "bold" }}
                  variant="h6"
                  component="h2"
                >
                  {myUser.userName}
                </Typography>
              </Stack>
              <Stack
                sx={{
                  marginLeft: 20,
                  marginTop: -3,
                  justifyContent: "center",
                  alignItems: "center",
                }}
                spacing={7}
                direction={"row"}
              >
                <Typography
                  sx={{ fontSize: "15px" }}
                  variant="h6"
                  component="h2"
                >
                  {/* {myUser.posts.length}posts */}
                </Typography>
                <Typography
                  sx={{ fontSize: "15px", textAlign: "center" }}
                  variant="h6"
                  component="h2"
                >
                  652 <br></br> followers
                </Typography>
                <Typography
                  sx={{ fontSize: "15px", textAlign: "center" }}
                  variant="h6"
                  component="h2"
                >
                  1,384 <br></br> following
                </Typography>
              </Stack>
            </Stack>
            <Stack
              sx={{
                marginLeft: 33,
                marginTop: 2,
                marginBottom: 2,
                justifyContent: "start",
                alignItems: "start",
              }}
              direction={"column"}
            >
              <Typography sx={{ fontSize: "17px" }} variant="h6" component="h2">
                <h2 style={{ margin: "0" }}>{myUser.userName}</h2>
                {myUser.bio}
              </Typography>
            </Stack>
            <Box
              sx={{
                width: "auto",
                display: "flex",
                justifyContent: "start",
                alignItems: "center",
                gap: 3,
                marginBottom: 2,
                marginLeft: 10,
                marginTop: 5,
              }}
            >
              {/* <avatar name={"Nice memories"} images={image2} />
                <avata name={"Nice memories"} images={image3} />
                <StoryCircle name={"Nice memories"} images={image4} />
                <StoryCircle name={"New"} images={plus} /> */}
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "35px",
                }}
              >
                <Button
                  variant="contained"
                  sx={{
                    height: 36,
                    width: "30%",
                    fontSize: "15px",
                    textTransform: "lowercase",
                  }}
                >
                  follow
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    height: 36,
                    width: "30%",
                    fontSize: "15px",
                    textTransform: "lowercase",
                    bgcolor: "white",
                    color: "blue",
                  }}
                >
                  message
                </Button>
              </Box>
            </Box>
          </Box>
          {myUser.status === "private" ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
                height: "100%",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: "bold",
                fontSize: "25px",
              }}
            >
              <i>
                <AiFillLock
                  style={{
                    color: "white",
                    fontSize: "100px",
                    marginTop: "100px",
                  }}
                />
              </i>
              <h2 style={{ marginTop: "0" }}>this account is private</h2>
            </div>
          ) : (
            <>
              <TabProfile />
              <UserProfilePosts posts={myUser.posts} />
            </>
          )}
        </>
      )}
    </Container>
  );
}
