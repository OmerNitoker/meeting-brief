import { useState, useEffect, useCallback } from "react";
import client from "../api/client";
import type { MeetingListItem, Meeting } from "../types";

export function useMeetingsList() {
  const [meetings, setMeetings] = useState<MeetingListItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMeetings = useCallback(async () => {
    try {
      const res = await client.get("/api/meetings/");
      setMeetings(res.data);
    } catch {
      // handled by interceptor
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMeetings();
  }, [fetchMeetings]);

  return { meetings, loading, refetch: fetchMeetings };
}

export function useMeeting(id: string | undefined) {
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchMeeting = useCallback(async () => {
    if (!id) return;
    try {
      const res = await client.get(`/api/meetings/${id}`);
      setMeeting(res.data);
    } catch {
      // handled by interceptor
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchMeeting();
  }, [fetchMeeting]);

  // Poll while processing
  useEffect(() => {
    if (!meeting || meeting.status === "completed" || meeting.status === "error") return;

    const interval = setInterval(fetchMeeting, 5000);
    return () => clearInterval(interval);
  }, [meeting?.status, fetchMeeting]);

  return { meeting, loading, refetch: fetchMeeting };
}
