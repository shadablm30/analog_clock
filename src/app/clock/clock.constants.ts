export const CLOCK_CONSTANTS = {

    // The center point of the clock in percentage.
    // We use 50 because the clock is positioned using CSS (50% = exact center).
    CENTER_OFFSET:50,

    // Radius distance from the center where the numbers (1–12) will be placed.
    // This helps position numbers around the circular clock face.
    RADIUS: 45,

    // Each hour mark on a clock is separated by 30 degrees.
    // Example:
    // 12 -> 0°
    // 1  -> 30°
    // 2  -> 60°
    // ...
    // 12 hours * 30 degrees = 360 degrees (full circle)
    DEGREEES_PER_HOUR: 30,

    // Conversion factor from degrees to radians.
    // JavaScript Math.sin() and Math.cos() functions require radians.
    // Formula: radians = degrees × (π / 180)
    DEG_TO_RAD:Math.PI/180,

    // ================= CLOCK HANDS =================

    // The minute and second hands move 6 degrees every step.
    // Because:
    // 360 degrees / 60 minutes = 6 degrees per minute
    // 360 degrees / 60 seconds = 6 degrees per second
    DEGREES_PER_MINUTE_SECOND: 6,

    // Adjustment factor used to smoothly move the hour hand
    // when minutes increase.
    // Example:
    // At 3:30 the hour hand should be between 3 and 4.
    // So hour hand moves slightly with minutes.
    MINUTE_ADJUSTMENT:0.5,

    // Adjustment factor used for smoother minute hand movement
    // based on seconds progression.
    // This prevents the minute hand from jumping abruptly.
    SECOND_ADJUSTMENT:0.1,

    // Rotation offset used to correct the default CSS rotation
    // so that clock hands start from the 12 o’clock position.
    // Without this offset the hand may start from the 3 o’clock direction.
    OFFSET_ROTATION:100,

}