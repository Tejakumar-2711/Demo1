import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { ErrorpageComponent } from './errorpage/errorpage.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { IphoneComponent } from './navigatingcomponents/iphone/iphone.component';
import { AndroidComponent } from './navigatingcomponents/android/android.component';
import { HelpComponent } from './navigatingcomponents/help/help.component';
import { CompanyComponent } from './navigatingcomponents/company/company.component';
import { BannerComponent } from './welcome/banner/banner.component';
import { AndroidUsersComponent } from './welcome/android-users/android-users.component';
import { MobileSecurityComponent } from './welcome/mobile-security/mobile-security.component';
import { AppSpywareComponent } from './welcome/app-spyware/app-spyware.component';
import { SpyingOnYourPhoneComponent } from './welcome/spying-on-your-phone/spying-on-your-phone.component';
import { LatestInsightsComponent } from './welcome/latest-insights/latest-insights.component';
import { SocialMediaComponent } from './welcome/social-media/social-media.component';


@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
      ErrorpageComponent,
      NavbarComponent,
      FooterComponent,
      IphoneComponent,
      AndroidComponent,
      HelpComponent,
      CompanyComponent,
      BannerComponent,
      AndroidUsersComponent,
      MobileSecurityComponent,
      AppSpywareComponent,
      SpyingOnYourPhoneComponent,
      LatestInsightsComponent,
      SocialMediaComponent,
  

  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
