
import { useEffect, useState } from 'react'

function Header() {
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>

        const updateClock = () => {
            setNow(new Date())
            timeout = setTimeout(updateClock, 60_000)
        }

        timeout = setTimeout(
            updateClock,
            60_000 - (Date.now() % 60_000)
        )

        return () => clearTimeout(timeout)
    }, [])

    const greeting =
        now.getHours() < 12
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
        <header className="flex h-[103px] shrink-0 items-center justify-between bg-[#0c5be2] px-[32px] text-white max-sm:h-[86px] max-sm:px-4">
            <div>
                <h1 className="mb-[5px] text-[29px] leading-none font-extrabold tracking-[0.1px] max-sm:text-[20px]">
                    {greeting}, AJAYKUMAR
                </h1>

                <p className="text-base leading-[1.2] font-semibold max-sm:text-xs">
                    {date} {time}
                </p>
            </div>

            <button
                className="grid size-[37px] shrink-0 place-items-center rounded-full border-[3px] border-white bg-transparent p-0 font-serif text-2xl leading-none text-white transition-colors duration-200 hover:bg-white/15"
                type="button"
                aria-label="Information"
            >
                i
            </button>
        </header>
    )
}

export default Header
