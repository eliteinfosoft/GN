import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type ModalState =
  | 'none'
  | 'plan-selection'
  | 'create-account'
  | 'sign-in'
  | 'reset-password'
  | 'check-email-reset'
  | 'check-email-verify'
  | 'payment'
  | 'subscription-success';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Viewer state
  currentPage = signal(16);
  totalPages = signal(16);
  zoomLevel = signal(100);

  // Auth/subscription state
  modal = signal<ModalState>('none');
  isSubscribed = signal(false);
  showSubscriptionBanner = signal(false);
  selectedPlan = signal<'monthly' | 'annual'>('monthly');

  // Form values
  email = signal('');
  password = signal('');
  showPassword = signal(false);
  passwordTouched = signal(false);
  cardNumber = signal('');
  expiry = signal('');
  cvv = signal('');
  nameOnCard = signal('');
  resetEmail = signal('');

  get passwordState(): 'default' | 'active' | 'success' | 'invalid' {
    if (!this.passwordTouched()) return 'default';
    if (this.password().length === 0) return 'active';
    if (this.password().length >= 8) return 'success';
    return 'invalid';
  }

  onPasswordInput() {
    this.passwordTouched.set(true);
  }

  openModal(state: ModalState) {
    this.modal.set(state);
  }

  closeModal() {
    this.modal.set('none');
  }

  // Flow actions
  onStartReading() { this.modal.set('plan-selection'); }
  onAlreadySubscribed() { this.modal.set('sign-in'); }
  onSignInFromNav() { this.modal.set('sign-in'); }
  onPlanContinueToPayment() { this.modal.set('create-account'); }
  onCreateAccountContinue() { this.modal.set('check-email-verify'); }
  onSignInContinue() { this.modal.set('none'); }
  onForgotPassword() { this.modal.set('reset-password'); }
  onSendResetLink() { this.modal.set('check-email-reset'); }
  onBackToSignIn() { this.modal.set('sign-in'); }
  onContinueToPayment() { this.modal.set('payment'); }
  onPay() { this.modal.set('subscription-success'); }
  onReadToday() {
    this.modal.set('none');
    this.isSubscribed.set(true);
    this.showSubscriptionBanner.set(true);
  }
  onDismissBanner() { this.showSubscriptionBanner.set(false); }

  // Viewer controls
  prevPage() { if (this.currentPage() > 1) this.currentPage.update(p => p - 1); }
  nextPage() { if (this.currentPage() < this.totalPages()) this.currentPage.update(p => p + 1); }
  zoomIn() { this.zoomLevel.update(z => Math.min(z + 25, 200)); }
  zoomOut() { this.zoomLevel.update(z => Math.max(z - 25, 50)); }
  resetZoom() { this.zoomLevel.set(100); }
  togglePassword() { this.showPassword.update(v => !v); }
}
