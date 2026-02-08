import { createBrowserRouter } from 'react-router';
import { WelcomeCheckIn } from './components/onboarding/WelcomeCheckIn';
import { AuthScreen } from './components/onboarding/AuthScreen';
import { SignUpSteps } from './components/onboarding/SignUpSteps';
import { OnboardingComplete } from './components/onboarding/OnboardingComplete';
import MainApp from './components/MainApp';
import { SupportView } from './components/SupportView';


export const router = createBrowserRouter([
  {
    path: '/welcome',
    Component: WelcomeCheckIn,
  },
  {
    path: '/auth',
    Component: AuthScreen,
  },
  {
    path: '/signup',
    Component: SignUpSteps,
  },
  {
    path: '/onboarding-complete',
    Component: OnboardingComplete,
  },
  {
    path: '/support',          
    Component: SupportView,
  },
  {
    path: '/',
    Component: MainApp,
  },
]);