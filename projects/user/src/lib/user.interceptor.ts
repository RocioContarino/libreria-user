// import { HttpInterceptorFn } from '@angular/common/http';

// export const userInterceptor: HttpInterceptorFn = (req, next) => {
//   return next(req);
// };

import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserFacadeService } from './user-facade.service';

@Injectable()
export class UserInterceptor implements HttpInterceptor {

  constructor(private userFacade: UserFacadeService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    const user = this.userFacade.getUser();

    if (user) {
      const cloned = req.clone({
        setHeaders: {
          'x-user-id': user.id.toString()
        }
      });
      return next.handle(cloned);
    }

    return next.handle(req);
  }
}
