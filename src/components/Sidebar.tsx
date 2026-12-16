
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

import {
    businessUnitsQuery,
    managementUnitsQuery,
} from '#/queries/queries'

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
} = useQuery(businessUnitsQuery())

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
} = useQuery(managementUnitsQuery(businessUnitId))

    // Automatically select the first Management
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
        <div className="sidebar-content">
            <section className="welcome-section">
                <p className="country-label">Country: India</p>
                <h2 className="welcome-title"><span>👋</span> Welcome</h2>
                <p className="welcome-copy">
                    Welcome to the Trading Days Calendar App. Here you can enter and edit your
                    trading days. You can edit up to PY-1 and you will be able to update next
                    year as of December CY. Click the CY-1 icon in the top right for instructions
                    on how to update.
                </p>
            </section>

            <section className="business-unit-section">
                {isBusinessPending && <p>Loading Business Units...</p>}

                {isBusinessError && (
                    <p className="text-red-500">{businessError.message}</p>
                )}

                {!isBusinessPending && !isBusinessError && (
                    <Select
                        value={businessUnitId}
                        onValueChange={handleBusinessUnitChange}
                    >
                        <SelectTrigger className="sidebar-select">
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

            <section className="management-section">
                <p className="management-label"><span>🏬</span> Select Your Management Unit</p>

                {businessUnitId && isManagementPending && (
                    <p>Loading Managements...</p>
                )}

                {isManagementError && (
                    <p className="text-red-500">{managementError.message}</p>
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
                    <SelectTrigger className="sidebar-select">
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
