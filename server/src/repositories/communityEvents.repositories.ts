import { PrismaClient } from "@prisma/client";
import type { CommunityEventDTO } from "../types/communityEvents.types.js";

const prisma = new PrismaClient();

export const communityEventsRepositories = {
  async createCommunityEvents(data: CommunityEventDTO & { userId: string }) {
    return await prisma.communityevents.create({
      data: {
        eventtitle: data.eventTitle,
        community_event_date: new Date(data.eventDate),
        community_event_time: new Date(`1970-01-01T${data.eventTime}:00Z`),
        location_or_venue: data.locationOrVenue,
        category: data.category,
        organizer: data.organizer,
        description: data.description,
        community_event_banner_url: data.communityEventsBannerImageUrl ?? null,
        user_id: data.userId,
      },
    });
  },

  async getCommunityEvents() {
    return await prisma.communityevents.findMany({
      include: {
        _count: {
          select: { event_registrations: true },
        },
      },
    });
  },

  async deleteCommunityEvents(id: string) {
    return await prisma.communityevents.delete({
      where: {
        id: id,
      },
    });
  },
  async eventRegister(userId: string, eventId: string) {
    return await prisma.event_registrations.create({
      data: {
        user_id: userId,
        event_id: eventId,
      },
    });
  },
};
