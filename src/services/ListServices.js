import Client from "./api"

export const getAllList = async () => {
  try {
    const res = await Client.get("/list")
    return res.data
  } catch (error) {
    throw error
  }
}

export const getList = async (listId) => {
  try {
    const res = await Client.get(`/list/${listId}`)
    return res.data
  } catch (error) {
    throw error
  }
}

export const createList = async (data) => {
  try {
    const res = await Client.post("/list", data)
    return res.data
  } catch (error) {
    throw error
  }
}

export const updateList = async (listId, data) => {
  try {
    const res = await Client.put(`/list/${listId}`, data)
    return res.data
  } catch (error) {
    throw error
  }
}

export const deleteList = async (listId) => {
  try {
    const res = await Client.delete(`/list/${listId}`)
    return res.data
  } catch (error) {
    throw error
  }
}
