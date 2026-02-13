import api from "../lib/axios";
import type { PlayItem } from "../pages/guest/types/PlayItem";

export type AuthPayload = {
	userName?:string;
  email: string;
  password: string;
};

export const loginApi = (data: AuthPayload) => {
  return api.post("/users/login", data);
};

export const registerApi = (data: AuthPayload) => {
  return api.post("/users/register", data);
};
export const getAllActivities = async (): Promise<PlayItem[]> => {
  const res = await api.get("/activities");
  return res.data.data;
};
export const getAllActivityById = async (id:string): Promise<PlayItem> => {
  const res = await api.get("/activities/"+id);
  return res.data.data;
};
export const deleteActivity = async (id: string) => {
  await api.delete(`/activities/${id}`);
};


export const createActivity = async (data: FormData) => {
	console.log(data.getAll)
  const res = await api.post("/activities", data,{  headers: {
      "Content-Type": "multipart/form-data",
    }});
  return res.data;
};

export const updateActivity = async (id: string, data: FormData) => {
  const res = await api.put(`/activities/${id}`, data,{  headers: {
      "Content-Type": "multipart/form-data",
    }});
  return res.data;
};

