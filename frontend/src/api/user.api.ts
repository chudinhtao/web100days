import api from "../lib/axios";
import type { Activity } from "../pages/types/Activity";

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
export const getAllActivities = async (): Promise<Activity[]> => {
  const res = await api.get("/activities");
  return res.data.data;
};
export const deleteActivity = async (id: string) => {
  await api.delete(`/activities/${id}`);
};


export const createActivity = async (data: Activity) => {
  const res = await api.post("/activities", data);
  return res.data;
};

export const updateActivity = async (id: string, data: Activity) => {
  const res = await api.put(`/activities/${id}`, data);
  return res.data;
};

