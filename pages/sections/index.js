import { ClubHeaderComponent } from '../../components/club-header/index.js'
import { SectionsFilterComponent } from '../../components/sections-filter/index.js'
import { SportSectionCardComponent } from '../../components/sport-section-card/index.js'
import { SectionPage } from '../section/index.js'
import { SectionFormPage } from '../section-form/index.js'
import { ajax } from '../../modules/ajax.js'
import { sectionUrls } from '../../modules/sectionUrls.js'

export class SectionsPage {
    constructor(parent) {
        this.parent = parent
        this.filterText = ''
        this.coachFilter = ''
        this.requestNumber = 0
    }

    get cardsRoot() { return document.getElementById('sections-list') }

    getHTML() {
        return `
            <div id="sections-page">
                <div id="club-header-root"></div>
                <main class="container py-4">
                    <h1 class="club-page-title">Запись в спортивные секции</h1>
                    <div class="d-flex gap-2 mb-4">
                        <div id="sections-filter-root" class="flex-grow-1"></div>
                        <button id="section-add" class="btn club-btn club-btn--blue" type="button">Добавить</button>
                    </div>
                    <p id="sections-error" class="club-error" role="alert"></p>
                    <div id="sections-list" class="club-cards"></div>
                </main>
            </div>`
    }

    clickHome() {
        this.filterText = ''
        this.coachFilter = ''
        this.render()
    }

    inputFilter(sportName, coachName) {
        this.filterText = sportName
        this.coachFilter = coachName
        this.renderCards()
    }

    clickAdd() {
        new SectionFormPage(this.parent).render()
    }

    clickDetails(event) {
        new SectionPage(this.parent, event.currentTarget.dataset.id).render()
    }

    async clickRemove(event) {
        const button = event.currentTarget
        button.disabled = true
        try {
            await ajax.delete(sectionUrls.byId(button.dataset.id))
            if (this.parent.firstElementChild === this.pageElement) this.renderCards()
        } catch (error) {
            button.disabled = false
            if (this.parent.firstElementChild === this.pageElement) this.showError(error.message)
        }
    }

    showError(message) {
        const notice = this.parent.querySelector('#sections-error')
        if (notice) notice.textContent = message
    }

    async renderCards() {
        const requestNumber = ++this.requestNumber
        this.cardsRoot.innerHTML = '<p class="text-muted">Загрузка секций...</p>'
        this.showError('')
        const isCurrent = () => requestNumber === this.requestNumber &&
            this.parent.firstElementChild === this.pageElement
        try {
            const sportSections = await ajax.get(sectionUrls.list(this.filterText))
            if (!isCurrent()) return
            this.cardsRoot.innerHTML = ''
            const coachQuery = this.coachFilter.trim().toLocaleLowerCase('ru')
            const matches = sportSections.filter(section =>
                String(section.coachName ?? '').toLocaleLowerCase('ru').includes(coachQuery)
            )
            if (matches.length === 0) {
                this.cardsRoot.insertAdjacentHTML('beforeend', '<p class="text-muted">Секции не найдены</p>')
                return
            }
            matches.forEach(sportSection => {
                const card = new SportSectionCardComponent(this.cardsRoot)
                card.render(sportSection, this.clickDetails.bind(this), this.clickRemove.bind(this))
            })
        } catch (error) {
            if (!isCurrent()) return
            this.cardsRoot.innerHTML = ''
            this.showError(error.message)
        }
    }

    render() {
        this.parent.innerHTML = this.getHTML()
        this.pageElement = this.parent.firstElementChild
        new ClubHeaderComponent(document.getElementById('club-header-root')).render(this.clickHome.bind(this))
        new SectionsFilterComponent(document.getElementById('sections-filter-root'))
            .render(this.filterText, this.coachFilter, this.inputFilter.bind(this))
        document.getElementById('section-add').addEventListener('click', this.clickAdd.bind(this))
        this.renderCards()
    }
}
