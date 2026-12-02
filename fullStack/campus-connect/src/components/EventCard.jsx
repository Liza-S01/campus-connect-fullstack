// export default function EventCard({ event, isRegistered, onToggle }) {
//   const seatsLeft = event.seats - event.registered - (isRegistered ? 1 : 0);

//   return (
// 	<article className='card'>
//   	<span className='badge'>{event.category}</span>
//   	<h3>{event.title}</h3>
//   	<p className='muted'>{event.club} · {event.date}</p>
//   	<p>{seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}</p>
//   	<button
//     	onClick={() => onToggle(event.id)}
//     	disabled={seatsLeft === 0 && !isRegistered}
//   	>
//     	{isRegistered ? 'Cancel RSVP' : 'RSVP'}
//   	</button>
// 	</article>
//   );
// } 



import { Link } from 'react-router-dom';

export default function EventCard({ event, isRegistered, onToggle }) {
    const taken = event.registered + (isRegistered ? 1 : 0);
    const seatsLeft = Math.max(0, event.seats - taken);
    const fillPercent = event.seats > 0 ? Math.min(100, Math.round((taken / event.seats) * 100)) : 0;
    const categorySlug = (event.category || 'tech').toLowerCase();
    const badgeClass = `badge badge-${categorySlug}`;
    const cardClass = `card card-${categorySlug}`;

    return (
        <article className={cardClass}>
            <div className="card-top">
                <span className={badgeClass}>{event.category}</span>
                <span className="card-date">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {event.date}
                </span>
            </div>

            <h3>
                <Link to={`/events/${event.id}`}>{event.title}</Link>
            </h3>

            <p className="card-club">Hosted by {event.club}</p>

            <div className="card-footer">
                <div className="card-capacity">
                    <div className="capacity-header">
                        <span className={seatsLeft === 0 ? 'capacity-text full' : 'capacity-text'}>
                            {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}
                        </span>
                        <span className="muted">{fillPercent}% full</span>
                    </div>
                    <div className="capacity-bar">
                        <div
                            className={seatsLeft === 0 ? 'capacity-fill full' : 'capacity-fill'}
                            style={{ width: `${fillPercent}%` }}
                        />
                    </div>
                </div>

                <button
                    className={isRegistered ? 'btn btn-registered' : 'btn'}
                    onClick={() => onToggle(event.id)}
                    disabled={seatsLeft === 0 && !isRegistered}
                >
                    {isRegistered ? 'Registered ✓ (Cancel)' : 'RSVP'}
                </button>
            </div>
        </article>
    );
}
