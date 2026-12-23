import { createBrowserRouter, Navigate } from 'react-router'
import { AppShell } from '@/app/app-shell'
import { AuthLayout } from '@/app/auth-layout'
import {
  GuestOnly,
  RequireAuth,
  RequireMustChangePassword,
  RequirePasswordChanged,
} from '@/app/route-guards'
import { PublicCatalogLayout } from '@/app/public-catalog-layout'
import { ChangePasswordPage } from '@/pages/change-password-page'
import { DataViewPage } from '@/pages/data-view-page'
import { DatePickerPage } from '@/pages/date-picker-page'
import { DisciplineCurriculumPage } from '@/pages/discipline-curriculum-page'
import { DisciplinesPage } from '@/pages/disciplines-page'
import { DropdownPage } from '@/pages/dropdown-page'
import { HomePage } from '@/pages/home-page'
import { LoginPage } from '@/pages/login-page'
import { MyDisciplineSkillPage } from '@/pages/my-discipline-skill-page'
import { TopicCanonicalPage } from '@/pages/topic-canonical-page'
import { TopicContentEditPage } from '@/pages/topic-content-edit-page'
import { TopicGroupCanonicalPage } from '@/pages/topic-group-canonical-page'
import { TopicGroupTopicsPage } from '@/pages/topic-group-topics-page'
import { TopicGroupsPage } from '@/pages/topic-groups-page'
import { UsersPage } from '@/pages/users-page'

export const router = createBrowserRouter([
  {
    element: <PublicCatalogLayout />,
    children: [
      {
        path: '/topic-groups/:slug',
        element: <TopicGroupCanonicalPage />,
      },
      { path: '/topics/:slug', element: <TopicCanonicalPage /> },
    ],
  },
  {
    element: <GuestOnly />,
    children: [
      {
        element: <AuthLayout />,
        children: [{ path: '/login', element: <LoginPage /> }],
      },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <RequireMustChangePassword />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              { path: '/change-password', element: <ChangePasswordPage /> },
            ],
          },
        ],
      },
      {
        element: <RequirePasswordChanged />,
        children: [
          {
            element: <AppShell />,
            children: [
              { path: '/', element: <HomePage /> },
              {
                path: '/my/disciplines/:disciplineId',
                element: <MyDisciplineSkillPage />,
              },
              { path: '/users', element: <UsersPage /> },
              { path: '/disciplines', element: <DisciplinesPage /> },
              {
                path: '/disciplines/:disciplineId/topic-groups',
                element: <DisciplineCurriculumPage />,
              },
              { path: '/topic-groups', element: <TopicGroupsPage /> },
              {
                path: '/topic-groups/:topicGroupId/topics',
                element: <TopicGroupTopicsPage />,
              },
              {
                path: '/topic-groups/:topicGroupId/topics/:topicId/content',
                element: <TopicContentEditPage />,
              },
              { path: '/dev/data-view', element: <DataViewPage /> },
              { path: '/dev/dropdown', element: <DropdownPage /> },
              { path: '/dev/date-picker', element: <DatePickerPage /> },
            ],
          },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
