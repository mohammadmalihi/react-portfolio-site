// import React, { useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const AppLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
//   const navigate = useNavigate();

//   const checkConnection = async () => {
//     try {
//       const response = await fetch("/api/person/general-info", {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${localStorage.getItem("login_token")}`,
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         if (!data.connected) {
//           navigate("/rp/login");
//         }
//       } else {
//         console.error("Failed to fetch general info");
//         navigate("/rp/login");
//       }
//     } catch (error) {
//       console.error("Error fetching general info:", error);
//       navigate("/rp/login");
//     }
//   };

//   useEffect(() => {
//     checkConnection();
//   }, []);

//   return <div>{children}</div>;
// };

// export default AppLayout;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AppLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const navigate = useNavigate();
  const homepage = process.env.PUBLIC_URL || "/";

  const [redirect, setRedirect] = useState(true);
  // const [getNotifs, setGetNotifs] = useState(false);
  // const [checkToDo, setCheckToDo] = useState(true);

  const checkConnection = async () => {
    try {
      const formData = new FormData();
      formData.append("redirect", redirect.toString());
      // formData.append("getNotifs", getNotifs.toString());
      // formData.append("checkToDo", checkToDo.toString());

      const token = localStorage.getItem("login_token");
      console.log("Login Token:", token); 

      const response = await fetch(
        "https://samizco.ir/api/check_user_verification",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.error) {
          console.error("Error:", data.error);
          navigate(`${homepage}/login`);
        } else {
          if (!data.blLogin) {
            navigate(`${homepage}/login`);
          }
        }
      } else {
        console.error("Failed to check user verification");
        navigate(`${homepage}/login`);
      }
    } catch (error) {
      console.error("Error during the API call:", error);
      navigate(`${homepage}/login`);
    }
  };

  const toggleRedirect = () => setRedirect((prev) => !prev);
  // const toggleGetNotifs = () => setGetNotifs((prev) => !prev);
  // const toggleCheckToDo = () => setCheckToDo((prev) => !prev);

  useEffect(() => {
    checkConnection();
  }, [redirect]);

  return children;
};

export default AppLayout;
