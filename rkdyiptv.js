export default async function handler(req, res) {
  const playlistUrl = 'http://b1g.ooo:80/get.php?username=Sohail&password=12345&type=m3u_plus';

  try {
    // Fetch playlist
    const response = await fetch(playlistUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch playlist: ${response.statusText}`);
    }

    let content = await response.text();

    // 🧹 Remove unwanted formats
    content = content.replace(
      /#EXTINF:[^\n]*\n[^\n]+\.(mp4|mkv|avi|flv|webp|webm|divx|ts)\n?/gi,
      ''
    );

    // 🧼 Clean up extra blank lines
    content = content.replace(/\n{2,}/g, '\n');

    // Headers
    res.setHeader('Content-Type', 'audio/mpegurl');
    res.setHeader('Content-Disposition', 'attachment; filename="playlist.m3u"');

    res.status(200).send(content);
  } catch (err) {
    res.status(500).send('Server Error: ' + err.message);
  }
}
