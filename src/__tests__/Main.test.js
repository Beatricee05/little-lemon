import { initializeTimes, updateTimes, parseDate } from "../components/Main";
import { fetchAPI, submitAPI } from "../api/api";

describe("booking reducer", () => {
  test("initializeTimes returns today's times from the API", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times).toEqual(fetchAPI(new Date()));
  });

  test("updateTimes returns the times for the selected date", () => {
    const result = updateTimes([], { type: "UPDATE_TIMES", payload: "2030-05-10" });
    expect(result).toEqual(fetchAPI(new Date(2030, 4, 10)));
  });

  test("updateTimes returns the same state for unknown actions", () => {
    const state = ["17:00"];
    expect(updateTimes(state, { type: "UNKNOWN" })).toBe(state);
  });

  test("parseDate builds a local date without timezone shift", () => {
    const date = parseDate("2030-05-10");
    expect(date.getFullYear()).toBe(2030);
    expect(date.getMonth()).toBe(4);
    expect(date.getDate()).toBe(10);
  });
});

describe("mock API", () => {
  test("fetchAPI returns an empty list for an invalid date", () => {
    expect(fetchAPI("not a date")).toEqual([]);
  });

  test("fetchAPI returns times in HH:MM format", () => {
    fetchAPI(new Date(2030, 4, 10)).forEach((time) => {
      expect(time).toMatch(/^\d{2}:\d{2}$/);
    });
  });

  test("submitAPI accepts complete bookings and rejects empty ones", () => {
    expect(submitAPI({ date: "2030-05-10", time: "18:00" })).toBe(true);
    expect(submitAPI(null)).toBe(false);
  });
});
