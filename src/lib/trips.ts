import { apiRequest } from "./api";

export interface CreateTripRequest {
  route_id: number;
  flight_number: string;
  aircraft_name: string;
  departure_time: string;
  arrival_time: string;
  total_seats: number;
  base_price: number;
}

export async function createTrip(data: CreateTripRequest) {
  return apiRequest("/trips/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}