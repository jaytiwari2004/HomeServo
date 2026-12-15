import api from "./api";

export const getProviderListings = async () => {
        const response = await api.get("/provider-listings/my");
        return response.data;
};

export const createProviderListing = async (listingData) => {
    const response = await api.post(
        "/provider-listings",
        listingData
    );

    return response.data;
};

export const getProviderListingById = async (listingId) => {
    const response = await api.get(
        `/provider-listings/${listingId}`
    );

    return response.data;
};
export const updateProviderListing = async (listingId, listingData) => {
    const response = await api.put(
        `/provider-listings/${listingId}`,
        listingData
    );

    return response.data;
};
export const deleteProviderListing = async (listingId) => {
    const response = await api.delete(
        `/provider-listings/${listingId}`
    );

    return response.data;
};
export const getListingsByCategory = async (categoryId) => {
    const response = await api.get(
        `/provider-listings/category/${categoryId}`
    );

    return response.data;
};