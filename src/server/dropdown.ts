import { BusinessUnit, Management } from "#/models";
import { createServerFn } from "@tanstack/react-start";

export const getBusinessUnits = createServerFn({
    method: 'GET',
}).handler(async () => {
    const units = await BusinessUnit.findAll({
        attributes: ['id', 'name'],
        order: [['name', 'ASC']]
    })

    return units.map((unit) => unit.toJSON())
})

export const getManagements = createServerFn({
    method: 'GET'
})
.validator((data: {business_unit_id: number}) => data)
.handler(async ({data}) => {
    const managements = await Management.findAll({
        attributes: ['id', 'name'],
        where: {
            business_unit_id: data.business_unit_id,
        },
        order: [['name', 'ASC']],
    })

    return managements.map((management) => management.toJSON())
})