import { LightningElement } from 'lwc';

import PNGS from '@salesforce/resourceUrl/PNGs';

export default class Hero extends LightningElement {
    imageClaudeArchitectFoundationsBadge = PNGS + '/badgeClaudeArchitectFoundations.png';
    imageSalesforcePlatformDeveloperBadge = PNGS + '/badgeSalesforcePlatformDeveloper.png';
    imageSalesforcePlatformAppBuilderBadge = PNGS + '/badgeSalesforcePlatformAppBuilder.png';
    imageSalesforcePlatformAdminBadge = PNGS + '/badgeSalesforcePlatformAdministrator.png';
    imageSalesforceAgentforceSpecialistBadge = PNGS + '/badgeSalesforceAgentforceSpecialist.png';

    imageMyTrailmoji = PNGS + '/myTrailmoji.png';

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