
import { useEffect } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { useQuery } from '@tanstack/react-query'

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

import { getBusinessUnits, getManagements } from '#/api/controllers/controller'

type SidebarProps = {
    businessUnitId: string
    setBusinessUnitId: Dispatch<SetStateAction<string>>
    managementId: string
    setManagementId: Dispatch<SetStateAction<string>>
}

function Sidebar({
    businessUnitId,
    setBusinessUnitId,
    managementId,
    setManagementId,
}: SidebarProps) {
    const {
        data: businessUnits = [],
        isPending: isBusinessPending,
        isError: isBusinessError,
        error: businessError,
    } = useQuery({
        queryKey: ['businessUnits'],
        queryFn: () => getBusinessUnits(),
    })

    useEffect(() => {
        if (!businessUnitId && businessUnits.length > 0) {
            setBusinessUnitId(String(businessUnits[0].id))
        }
    }, [businessUnits, businessUnitId, setBusinessUnitId])

    const {
        data: managementUnits = [],
        isPending: isManagementPending,
        isError: isManagementError,
        error: managementError,
    } = useQuery({
        queryKey: ['managementUnits', businessUnitId],
        queryFn: () =>
            getManagements({
                data: {
                    business_unit_id: Number(businessUnitId),
                },
            }),
        enabled: Boolean(businessUnitId),
    })

    useEffect(() => {
        if (managementUnits.length > 0) {
            const exists = managementUnits.some(
                (item) => String(item.id) === managementId
            )

            if (!exists) {
                setManagementId(String(managementUnits[0].id))
            }
        } else if (managementId) {
            setManagementId('')
        }
    }, [managementUnits, managementId, setManagementId])

    const handleBusinessUnitChange = (value: string | null) => {
        if (value === null) return

        setBusinessUnitId(value)
        setManagementId('')
    }

    return (
        <div className="flex h-full flex-col gap-7 p-6 max-sm:p-4">
            <section className="flex flex-col gap-3">
                <p className="text-sm font-semibold text-gray-600">
                    Country: India
                </p>

                <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
                    <span>👋</span> Welcome
                </h2>

                <p className="text-sm leading-[1.7] text-gray-700">
                    Welcome to the Trading Days Calendar App. Here you can enter and edit your
                    trading days. You can edit up to PY-1 and you will be able to update next
                    year as of December CY. Click the CY-1 icon in the top right for instructions
                    on how to update.
                </p>
            </section>

            <section className="flex flex-col gap-3">
                {isBusinessPending && (
                    <p className="text-sm text-gray-600">
                        Loading Business Units...
                    </p>
                )}

                {isBusinessError && (
                    <p className="text-sm text-red-500">
                        {businessError.message}
                    </p>
                )}

                {!isBusinessPending && !isBusinessError && (
                    <Select
                        value={businessUnitId}
                        onValueChange={handleBusinessUnitChange}
                    >
                        <SelectTrigger className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-800 shadow-sm focus:ring-2 focus:ring-blue-500">
                            <SelectValue>
                                {businessUnits.find(
                                    (unit) => String(unit.id) === businessUnitId
                                )?.name ?? 'Select Business Unit'}
                            </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Business Units</SelectLabel>

                                {businessUnits.map((unit) => (
                                    <SelectItem
                                        key={unit.id}
                                        value={String(unit.id)}
                                    >
                                        {unit.name}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                )}
            </section>

            <section className="flex flex-col gap-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                    <span>🏬</span>
                    Select Your Management Unit
                </p>

                {businessUnitId && isManagementPending && (
                    <p className="text-sm text-gray-600">
                        Loading Managements...
                    </p>
                )}

                {isManagementError && (
                    <p className="text-sm text-red-500">
                        {managementError.message}
                    </p>
                )}

                <Select
                    value={managementId}
                    onValueChange={(value) => {
                        if (value !== null) setManagementId(value)
                    }}
                    disabled={
                        !businessUnitId ||
                        isManagementPending ||
                        isManagementError ||
                        managementUnits.length === 0
                    }
                >
                    <SelectTrigger className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-800 shadow-sm focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50">
                        <SelectValue>
                            {managementUnits.find(
                                (management) => String(management.id) === managementId
                            )?.name ?? 'Select Management'}
                        </SelectValue>
                    </SelectTrigger>

                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Management</SelectLabel>

                            {managementUnits.map((management) => (
                                <SelectItem
                                    key={management.id}
                                    value={String(management.id)}
                                >
                                    {management.name}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </section>
        </div>
    )
}

export default Sidebar
