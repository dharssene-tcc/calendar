import { createFileRoute } from '@tanstack/react-router'
// import { getBusinessUnits } from '#/server/dropdown'
// import Sidebar from '#/components/Sidebar'
``
export const Route = createFileRoute('/')({
    // loader: () => getBusinessUnits(),
    component: Home,
})

function Home() {
    // const businessUnits = Route.useLoaderData()
    // console.log('business units', businessUnits);
    return (
        null
        // <div className="p-8">
        //     <p>
        //         Welcome to TanStack Start
        //     </p>

        //     {/* <Sidebar businessUnits={businessUnits} /> */}
        // </div>
    )
}