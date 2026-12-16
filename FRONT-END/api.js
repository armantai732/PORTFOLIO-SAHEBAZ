
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

// COMMON RESPONSE HANDLER
const parseResponse = async (response, fallbackMessage) => {
  const text = await response.text();
  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      if (!response.ok) {
        throw new Error(fallbackMessage);
      }

      throw new Error(
        "Invalid server response. Please check your API URL."
      );
    }
  }

  if (!response.ok) {
    const error = new Error(data.message || fallbackMessage);
    error.status = response.status;
    error.blocked = data.blocked || false;
    throw error;
  }

  return data;
};

// REGISTER
export const registerUser = async (formData) => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  return parseResponse(response, "Registration failed");
};

// LOGIN
export const loginUser = async (formData) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await parseResponse(response, "Login failed");

  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  if (data.user) {
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem(
      "role",
      data.user.role || data.role || "user"
    );
  }

  return data;
};

// ==========================================
// CONTACT API
// ==========================================

// CREATE CONTACT
export const submitContact = async (formData) => {
  const response = await fetch(`${API_URL}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  return parseResponse(response, "Contact submission failed");
};

// GET ALL CONTACTS - ADMIN
export const getAllContacts = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/contact`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse(response, "Failed to fetch contacts");
};

// UPDATE CONTACT STATUS
export const updateContactStatus = async (id, status) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/contact/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  return parseResponse(response, "Failed to update status");
};

// GET SINGLE CONTACT
export const getContactById = async (id) => {
  const response = await fetch(
    `${API_URL}/contact/${encodeURIComponent(id)}`
  );

  return parseResponse(response, "Contact details nahi milin.");
};

// GET MY CONTACTS
export const getMyContacts = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/contact/my`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse(response, "Unable to fetch inquiries.");
};

// DELETE CONTACT
export const deleteContactById = async (id) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/contact/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse(response, "Unable to delete contact.");
};

// ==========================================
// USERS API - ADMIN
// ==========================================

// GET ALL USERS
export const getAllUsers = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/users`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse(response, "Failed to fetch users");
};

// UPDATE USER
export const updateUser = async (id, userData) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userData),
  });

  return parseResponse(response, "Failed to update user");
};

// DELETE USER
export const deleteUser = async (id) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/users/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse(response, "Failed to delete user");
};

// ==========================================
// POSTS API
// ==========================================

// GET ALL POSTS
export const getAllPosts = async () => {
  const response = await fetch(`${API_URL}/posts`);
  return parseResponse(response, "Failed to fetch posts");
};

// GET SINGLE POST
export const getSinglePost = async (id) => {
  const response = await fetch(`${API_URL}/posts/${id}`);
  return parseResponse(response, "Failed to fetch post");
};

// CREATE POST
export const createPost = async (formData) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return parseResponse(response, "Post creation failed");
};

// UPDATE POST
export const updatePost = async (id, formData) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return parseResponse(response, "Failed to update post");
};

// UPDATE POST STATUS
export const updatePostStatus = async (id, status) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  return parseResponse(response, "Failed to update post status");
};

// DELETE POST
export const deletePost = async (id) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse(response, "Failed to delete post");
};

// ==========================================
// VIDEOS API
// ==========================================

// GET ALL VIDEOS
export const getAllVideos = async () => {
  const response = await fetch(`${API_URL}/videos`);
  return parseResponse(response, "Failed to fetch videos");
};

// GET SINGLE VIDEO
export const getSingleVideo = async (id) => {
  const response = await fetch(`${API_URL}/videos/${id}`);
  return parseResponse(response, "Failed to fetch video");
};

// CREATE VIDEO
export const createVideo = async (formData) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/videos`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return parseResponse(response, "Video upload failed");
};

// UPDATE VIDEO
export const updateVideo = async (id, formData) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/videos/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return parseResponse(response, "Failed to update video");
};

// UPDATE VIDEO STATUS
export const updateVideoStatus = async (id, status) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/videos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  return parseResponse(response, "Failed to update video status");
};

// DELETE VIDEO
export const deleteVideo = async (id) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Please login first.");
  }

  const response = await fetch(`${API_URL}/videos/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse(response, "Failed to delete video");
};
