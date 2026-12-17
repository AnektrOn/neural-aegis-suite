/**
 * Recul caméra pour le cadrage matière (bande visuelle du haut).
 * 1 = défaut — plus la valeur monte, plus le mesh paraît petit à l’écran.
 */
export const MATTER_CAMERA_DISTANCE_FACTOR = 1.7;

/**
 * Vitesse d’animation matière (shader + rotation + pulsation ambient).
 * 1 = vitesse pleine · 0.1 ≈ 90 % plus lent.
 */
export const MATTER_MOTION_FACTOR = 0.19;