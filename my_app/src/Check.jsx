import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// READ → GET
axios.get(API_URL)
  .then(res => {
    console.log("GET users:", res.data);
  });

// CREATE → POST
axios.post(API_URL, {
  name: "Insha",
  email: "insha@gmail.com"
})
.then(res => {
  console.log("POST user:", res.data);
});

// UPDATE → PUT
axios.put(API_URL + "/1", {
  name: "Insha Updated",
  email: "insha_updated@gmail.com"
})
.then(res => {
  console.log("PUT user:", res.data);
});

// DELETE → DELETE
axios.delete(API_URL + "/1")
  .then(res => {
    console.log("DELETE user success");
  });


  import React, { useEffect } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function Check() {

  useEffect(() => {

    // READ → GET
    axios.get(API_URL)
      .then(res => {
        console.log("GET users:", res.data);
      });

    // CREATE → POST
    axios.post(API_URL, {
      name: "Insha",
      email: "insha@gmail.com"
    })
    .then(res => {
      console.log("POST user:", res.data);
    });

    // UPDATE → PUT
    axios.put(API_URL + "/1", {
      name: "Insha Updated",
      email: "insha_updated@gmail.com"
    })
    .then(res => {
      console.log("PUT user:", res.data);
    });

    // DELETE → DELETE
    axios.delete(API_URL + "/1")
      .then(res => {
        console.log("DELETE user success");
      });

  }, []); // runs once when component loads

  return (
    <div>
      <h2>Axios CRUD Running</h2>
      <p>Open console to see output</p>
    </div>
  );
}

export default Check;