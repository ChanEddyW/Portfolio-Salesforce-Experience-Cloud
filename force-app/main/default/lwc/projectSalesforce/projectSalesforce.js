import { LightningElement } from 'lwc';

import ICONS from '@salesforce/resourceUrl/Icons';
import JPEGS from '@salesforce/resourceUrl/JPEGs';
import PNGS from '@salesforce/resourceUrl/PNGs';

export default class ProjectSalesforce extends LightningElement {
    // https://icons8.com/icons/set/external-link
    iconExternalURL = ICONS + '/icons8-external-link-16.png';

    imageCloudCodeAcademyCert = PNGS + '/CloudCodeAcademyCert.png';
    imageBYOLWREnhancedXPCloud = PNGS + '/XPCloudBYOLWREnhanced.png';
    imageTalentStacker = PNGS + '/TalentStacker.png';
    imageFlowSprintCert = PNGS + '/ClickedCertSprintFlow.png';
    imageTrailvenger = PNGS + '/TrailvengerWeek 2_Branding_Avatar.png';
    imageAstroshineCleaner = JPEGS + '/AstroshineCleanerAvatar.jpg';

    scrollBackToTopButton;

    renderedCallback() {
        this.scrollBackToTopButton = this.template.querySelector('.back-to-top');

        window.onscroll = () => {this.showOrHideButton()};
    }

    showOrHideButton() {
        if (document.body.scrollTop > 600 || document.documentElement.scrollTop > 600) {
            this.scrollBackToTopButton.style.display = 'block';
        } else {
            this.scrollBackToTopButton.style.display = 'none';
        }
    }

    scrollBackToTop() {
        const SCROLL_OPTIONS = {
            top: 0,
            left: 0,
            behavior: 'smooth'
        }

        window.scrollTo(SCROLL_OPTIONS);
    }
}