import { useEffect, useState } from 'react'

function Header() {
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>

        const updateClock = () => {
            setNow(new Date())
            timeout = setTimeout(updateClock, 60_000)
        }

        timeout = setTimeout(updateClock, 60_000 - (Date.now() % 60_000))

        return () => clearTimeout(timeout)
    }, [])

    const greeting = now.getHours() < 12
        ? 'GOOD MORNING'
        : now.getHours() < 17
            ? 'GOOD AFTERNOON'
            : 'GOOD EVENING'
    const date = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    })
    const time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    })

    return (
        <header className="app-header">
            <div>
                <h1>{greeting}, AJAYKUMAR</h1>
                <p>{date} {time}</p>
            </div>
            <button className="header-info" type="button" aria-label="Information">i</button>
        </header>
    )
}

export default Header;