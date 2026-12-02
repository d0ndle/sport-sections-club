// Единая точка для HTTP-запросов ЛР5. Результат передаётся в callback.
class Ajax {
    request(method, url, data, callback) {
        const xhr = new XMLHttpRequest()
        xhr.open(method, url)
        if (data !== null) xhr.setRequestHeader('Content-Type', 'application/json')

        xhr.onload = () => {
            let response = null
            try {
                response = xhr.responseText ? JSON.parse(xhr.responseText) : null
            } catch {
                callback(null, xhr.status, 'Сервер вернул некорректный JSON')
                return
            }
            callback(response, xhr.status, xhr.status >= 200 && xhr.status < 300
                ? null
                : response?.error || `Ошибка HTTP ${xhr.status}`)
        }
        xhr.onerror = () => callback(null, 0, 'Нет соединения с API или запрос заблокирован CORS')
        xhr.send(data === null ? null : JSON.stringify(data))
    }

    get(url, callback) { this.request('GET', url, null, callback) }
    post(url, data, callback) { this.request('POST', url, data, callback) }
    patch(url, data, callback) { this.request('PATCH', url, data, callback) }
    delete(url, callback) { this.request('DELETE', url, null, callback) }
}

export const ajax = new Ajax()
