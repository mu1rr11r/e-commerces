import { HttpInterceptorFn } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);
  const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  return next(req).pipe(
    catchError((err)=>{
      if (isBrowser) {
        toastr.error(err.error?.message, 'Error', { progressBar: true, closeButton: true });
      }
     return throwError(() => err);
    })
  );
};
