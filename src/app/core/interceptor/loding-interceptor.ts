import { HttpInterceptorFn } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const ngxSpinnerService = inject(NgxSpinnerService);
  const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  if (isBrowser) {
    ngxSpinnerService.show();
  }

  return next(req).pipe(
    finalize(() => {
      if (isBrowser) {
        ngxSpinnerService.hide();
      }
    })
  );
};