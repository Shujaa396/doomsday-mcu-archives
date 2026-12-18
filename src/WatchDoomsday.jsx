import React from 'react';
import './WatchDoomsday.css';

export default function WatchDoomsday(){
  return <section className="page watch-doomsday">
    <label>OFFICIAL MOVIE EXPERIENCE</label>
    <h1>Avengers: <em>Doomsday</em></h1>
    <p className="watch-intro">The next chapter of the MCU multiverse is here. Watch the official trailer and check the verified release information below.</p>
    <div className="movie-status"><span className="status-dot"/>NOW IN THEATERS <span className="status-divider">·</span> DECEMBER 18, 2026</div>
    <div className="trailer-frame">
      <iframe src="https://www.youtube-nocookie.com/embed/irVNGjRFZGk?rel=0" title="Avengers: Doomsday — Official Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
    </div>
    <div className="trailer-caption"><span>MARVEL STUDIOS</span><b>Official Trailer</b><small>Trailer playback is provided by YouTube. This is not the full-length movie.</small></div>
    <div className="movie-info-grid">
      <article><small>THEATRICAL RELEASE</small><h2>18 December 2026</h2><p>Now playing exclusively in cinemas. Local showtimes and ticket availability depend on your location.</p><a href="https://www.marvel.com/movies/avengers-doomsday" target="_blank" rel="noreferrer">Official Marvel movie page ↗</a></article>
      <article><small>STREAMING STATUS</small><h2>Not announced</h2><p>There is no confirmed Disney+ streaming date yet. We will only list an online release when it is officially announced.</p><a href="https://www.disneyplus.com/" target="_blank" rel="noreferrer">Visit Disney+ ↗</a></article>
    </div>
    <div className="movie-legal"><b>About this page</b><p>This fan archive embeds the official trailer only. The full film is copyrighted and is not hosted here. When an authorized full-length viewing option is officially available, this page can be updated with its legitimate destination.</p></div>
  </section>;
}
