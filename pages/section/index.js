import { ClubHeaderComponent } from '../../components/club-header/index.js'
import { SportSectionDetailsComponent } from '../../components/sport-section-details/index.js'
import { SectionsPage } from '../sections/index.js'
import { SectionFormPage } from '../section-form/index.js'
import { ajax } from '../../modules/ajax.js'
import { sectionUrls } from '../../modules/sectionUrls.js'

export class SectionPage {
    constructor(parent, id) {
        this.parent = parent
        this.id = id
    }

    getHTML() {
        return `
            <div id="section-page">
                <div id="club-header-root"></div>
                <main class="container py-4">
                    <div id="section-details-root"><p class="text-muted">Загрузка секции...</p></div>
                </main>
            </div>`
    }

    clickHome() {
        new SectionsPage(this.parent).render()
    }

    clickEdit() {
        new SectionFormPage(this.parent, this.id).render()
    }

    async render() {
        this.parent.innerHTML = this.getHTML()
        const pageElement = this.parent.firstElementChild
        new ClubHeaderComponent(document.getElementById('club-header-root')).render(this.clickHome.bind(this))
        const root = pageElement.querySelector('#section-details-root')
        try {
            const section = await ajax.get(sectionUrls.byId(this.id))
            if (this.parent.firstElementChild !== pageElement) return
            root.innerHTML = ''
            new SportSectionDetailsComponent(root).render(section, this.clickEdit.bind(this))
        } catch (error) {
            root.classList.add('club-error')
            root.textContent = error.message
        }
    }
}
