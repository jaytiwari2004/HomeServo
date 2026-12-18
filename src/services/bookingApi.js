import api from "./api";

export const getAllBookings = async () => {
    const response = await api.get("/bookings");
    return response.data;
};

export const getCustomerBookings = async () => {
    const response = await api.get("/bookings/customer/my");
    return response.data;
};

export const getBookingById = async (id) => {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
};

export const createBooking = async (booking) => {
    const response = await api.post("/bookings", booking);
    return response.data;
};

export const deleteBooking = async (id) => {
    await api.delete(`/bookings/${id}`);
};


export const createMarketplaceBooking = async (listingId, bookingDate) => {
    const response = await api.post(
        `/bookings/marketplace/${listingId}`,
        { bookingDate }
    );

    return response.data;
};

export const getProviderBookings = async () => {
    const response = await api.get("/bookings/provider/my");
    return response.data;
};

export const updateBookingStatus = async (bookingId, status) => {
    const response = await api.patch(
        `/bookings/${bookingId}/status`,
        { status }
    );

    return response.data;
};

export const cancelCustomerBooking = async (bookingId) => {
    const response = await api.patch(`/bookings/${bookingId}/cancel`);
    return response.data;
};

export const createReview = async (reviewData) => {
    const response = await api.post("/reviews", reviewData);
    return response.data;
};

