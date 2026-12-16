const API_BASE_URL = '/sport-sections'

export const sectionUrls = {
    list(sportName = '') {
        const url = new URL(API_BASE_URL, location.origin)
        if (sportName.trim()) url.searchParams.set('sportName', sportName.trim())
        return url.toString()
    },
    byId(id) {
        return `${API_BASE_URL}/${encodeURIComponent(id)}`
    },
    create() {
        return API_BASE_URL
    },
}
