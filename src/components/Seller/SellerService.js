export const registerSeller = async (formData) => {
    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }
  
    try {
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}/seller/register`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: data,
      });
  
      return await response.json();
    } catch (error) {
      return { message: "Error registering seller. Please try again later." };
    }
}