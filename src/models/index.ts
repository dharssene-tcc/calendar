import { BusinessUnit } from "./BusinessUnit";
import { Management } from "./ManagementUnit";
import { CalendarEntry } from './CalendarEntry'

BusinessUnit.hasMany(Management, {
    foreignKey: 'business_unit_id',
    as: 'managements',
})

Management.belongsTo(BusinessUnit, {
    foreignKey: 'business_unit_id',
    as: 'businessUnit',
})

BusinessUnit.hasMany(CalendarEntry, {
    foreignKey: 'business_unit_id',
    as: 'calendarEntries',
})

Management.hasMany(CalendarEntry, {
    foreignKey: 'management_id',
    as: 'calendarEntries',
})

CalendarEntry.belongsTo(BusinessUnit, {
    foreignKey: 'business_unit_id',
    as: 'businessUnit',
})

CalendarEntry.belongsTo(Management, {
    foreignKey: 'management_id',
    as: 'management',
})

export { BusinessUnit, Management, CalendarEntry }