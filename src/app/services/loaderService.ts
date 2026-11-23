import { inject, Service } from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Loader } from '../loader/loader';

@Service()
export class LoaderService {
  private overlay = inject(Overlay);
  private overlayRef: OverlayRef | null = null;

  public startLoading(): void {
    console.log('startLoading');
    if (this.overlayRef) {
      return;
    }

    this.overlayRef = this.overlay.create({
      hasBackdrop: true,
      scrollStrategy: this.overlay.scrollStrategies.block(),
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
    });

    this.overlayRef.attach(new ComponentPortal(Loader));
  }

  public stopLoading(): void {
    console.log('stopLoading');
    if (!this.overlayRef) {
      return;
    }

    this.overlayRef.detach();
    this.overlayRef.dispose();
    this.overlayRef = null;
  }
}
