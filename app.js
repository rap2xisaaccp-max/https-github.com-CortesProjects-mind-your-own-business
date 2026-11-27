const filename = "Voicy_Loud Moaning.mp3";
const url = "./" + encodeURIComponent(filename);
const h = React.createElement;

function AudioPage() {
  const player = React.useRef(null);
  const link = React.useRef(null);
  const requested = React.useRef(false);
  const [ready, setReady] = React.useState(false);
  const [status, setStatus] = React.useState("");

  React.useEffect(() => {
    player.current.play().catch(error => {
      if (error.name === "NotAllowedError" && !player.current.error) {
        setStatus("Press Play to listen. Your browser paused autoplay.");
      }
    });
  }, []);

  function onLoadedMetadata() {
    setReady(true);
    if (!requested.current) {
      requested.current = true;
      link.current.click();
    }
  }

  return h("main", null,
    h("h1", null, "Loud Moaning"),
    h("audio", {ref: player, src: url, controls: true, preload: "auto",
      onLoadedMetadata,
      onPlaying: () => setStatus(""),
      onError: () => {
        setReady(false);
        setStatus("The audio file could not be loaded.");
      }
    }),
    h("a", {ref: link, href: url, download: filename, hidden: !ready}, "Download MP3"),
    h("p", {role: "status"}, status)
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(AudioPage));
