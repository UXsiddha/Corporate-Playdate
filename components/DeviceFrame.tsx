/**
 * Presents the app inside a real phone chrome — bezel, dynamic island, home
 * indicator — so it reads as "an application," not a webpage column. On an
 * actual phone-sized viewport the bezel drops out and the app fills the true
 * screen edge-to-edge (see the media query in globals.css); the frame is a
 * desktop presentation device, not a permanent extra layer on real mobile.
 */
export function DeviceFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="device-backdrop">
      <div className="device-frame">
        <div className="device-island" aria-hidden />
        <div className="device-screen">{children}</div>
        <div className="device-home-indicator" aria-hidden />
      </div>
    </div>
  );
}
