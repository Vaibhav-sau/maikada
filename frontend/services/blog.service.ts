import api from "@/lib/axios";

export async function getBlogs(page = 1, limit = 10) {
  const response = await api.get("/blogs", {
    params: { page, limit },
  });

  return response.data;
}

export async function getLatestBlogs() {
  const response = await api.get("/blogs", {
    params: { limit: 6 },
  });

  return response.data;
}

export async function getFeaturedBlog() {
  const response = await api.get("/blogs", {
    params: { limit: 1 },
  });

  return response.data;
}

export async function getBlog(slug: string) {
  const response = await api.get(`/blogs/${slug}`);

  return response.data;
}

export async function createBlog(formData: FormData) {
  const response = await api.post(
    "/blogs",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
}

export async function updateBlog(
  id: string,
  formData: FormData
) {
  const response = await api.patch(
    `/blogs/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
}

export async function deleteBlog(id: string) {
  const response = await api.delete(`/blogs/${id}`);

  return response.data;
}

export async function publishBlog(id: string) {
  const response = await api.patch(
    `/blogs/${id}/publish`
  );

  return response.data;
}