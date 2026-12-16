export interface CommunityEventDTO {
  id?: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  locationOrVenue: string;
  category: string;
  organizer: string;
  description: string;
  communityEventsBannerImageUrl?: string | null | undefined;
}
