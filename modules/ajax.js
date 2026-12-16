async function request(method, url, data) {
    const options = { method }
    if (data !== undefined) {
        options.headers = { 'Content-Type': 'application/json' }
        options.body = JSON.stringify(data)
    }

    let response
    try {
        response = await fetch(url, options)
    } catch {
        throw new Error('Нет соединения с сервером')
    }
    if (response.status === 204) return null
    if (!response.ok) {
        const problem = await response.json().catch(() => null)
        throw new Error(problem?.error || `Ошибка HTTP ${response.status}`)
    }
    return response.json()
}

export const ajax = {
    get: url => request('GET', url),
    post: (url, data) => request('POST', url, data),
    patch: (url, data) => request('PATCH', url, data),
    delete: url => request('DELETE', url),
}
