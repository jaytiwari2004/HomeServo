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