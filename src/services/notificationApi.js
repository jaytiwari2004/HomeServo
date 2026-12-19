import api from "./api";

// Get logged-in user's notifications
export const getMyNotifications = async () => {
    const response = await api.get("/notifications");
    return response.data;
};

// Get unread notification count
export const getUnreadCount = async () => {
    const response = await api.get("/notifications/unread-count");
    return response.data;
};

// Mark notification as read
export const markNotificationAsRead = async (id) => {
    const response = await api.patch(`/notifications/${id}/read`);
    return response.data;
};