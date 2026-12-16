export interface CommunityEventTypes {
  id?: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  locationOrVenue: string;
  category: string;
  organizer: string;
  description: string;
  bannerImagePreview: string | null;
  bannerImageFile: File | null;
}

export interface CommunityEventApiResponse {
  _id: string | undefined;
  event_id: string | undefined;
  community_event_id: string | undefined;
  id?: string;
  eventtitle: string;
  community_event_date: string;
  community_event_time: string;
  location_or_venue: string;
  category: string;
  organizer: string;
  description: string;
  created_at: string;
  community_event_banner_url: string | null;
  attendees?: string[];
}
