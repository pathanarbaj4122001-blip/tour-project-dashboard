import { DashboardPage } from "./pages/dashboard/dashboardPage";
import { ErrorPage } from "./pages/errorPage/errorPage";

import { ProtectedRoute } from "./context/protectRoute";

import { Layout } from "./context/layout";

import { TourPackagePage } from "./pages/tour/tourPackage/tourPackge";
import { AddTourPackage } from "./pages/tour/tourPackage/addPackage";
import { UpdateTourPackage } from "./pages/tour/tourPackage/updatePackage";
import { TourHighlightPage } from "./pages/tour/tourHighlights/highlight";
import { LoginPage } from "./pages/registrationPage/loginPage";
import { TourIncludePage } from "./pages/tour/tourInclude/include";
import { TourExcludePage } from "./pages/tour/tourExclude/exclude";
import { TourItineraryPage } from "./pages/tour/tourItinerary/itinerary";
import { TourGalleryPage } from "./pages/tour/tourGallery/gallery";
import { TourTermConditionPage } from "./pages/tour/tourTermCondition/termCondition";
import { TourCancellationPage } from "./pages/tour/tourCancelllation/cancellation";
import { CategoryPage } from "./pages/category manager/category";
import { AddCategory } from "./pages/category manager/addcategory";
import { UpdateCategory } from "./pages/category manager/updateCategory";
import { TagPage } from "./pages/tag manager/tag";
import { AddTag } from "./pages/tag manager/addTag";
import { UpdateTag } from "./pages/tag manager/updateTag";
import { AddBlog } from "./pages/blog/addblog";
import { BlogPage } from "./pages/blog/blog";
import { UpdateBlog } from "./pages/blog/updateblog";
import { BlogGalleryPage } from "./pages/blog/blogGallery/gallery";
import { ApiProviderPage } from "./pages/api provider/apiProvider";
import { ApiFieldPage } from "./pages/api provider/apiField";
import { SubscriptionPage } from "./pages/subscription/subscription";

import { UpdateSubscription } from "./pages/subscription/updateSubscription";
import { PlanPage } from "./pages/plans/plans";
import { AddPlan } from "./pages/plans/addPlans";
import { UpdatePlan } from "./pages/plans/updatePlans";
import { AddSubscription } from "./pages/subscription/addSubscription";
import { FlightSuppliersPage } from "./pages/suppliers/flight suppliers/flightSupplier";
import { AddFlightSuppliers } from "./pages/suppliers/flight suppliers/addflightSupplier";
import { UpdateFlightSuppliers } from "./pages/suppliers/flight suppliers/updateflightSupplier";
import { HotelSuppliersPage } from "./pages/suppliers/hotel suppliers/hotelSupplier";
import { AddHotelSuppliers } from "./pages/suppliers/hotel suppliers/addhotelSupplier";
import { UpdateHotelSuppliers } from "./pages/suppliers/hotel suppliers/updateHotelSupplier";

export const PRoutes = [
  { path: "/", element: <LoginPage /> },

  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          { path: "dashboard", element: <DashboardPage /> },

          { path: "tour_packages", element: <TourPackagePage /> },
          { path: "add_package", element: <AddTourPackage /> },
          { path: "update_package/:id", element: <UpdateTourPackage /> },

          { path: "highlight/:id", element: <TourHighlightPage /> },
          { path: "tour_include/:id", element: <TourIncludePage /> },
          { path: "tour_exclude/:id", element: <TourExcludePage /> },
          { path: "tour_itinerary/:id", element: <TourItineraryPage /> },
          { path: "tour_gallery/:id", element: <TourGalleryPage /> },
          { path: "tour_term_condition/:id", element: <TourTermConditionPage /> },
          { path: "tour_cancellation/:id", element: <TourCancellationPage /> },

          { path: "category", element: <CategoryPage /> },
          { path: "add_category", element: <AddCategory /> },
          { path: "update_category/:id", element: <UpdateCategory/> },

          { path: "tag", element: <TagPage /> },
          { path: "add_tag", element: <AddTag /> },
          { path: "update_tag/:id", element: <UpdateTag/> },

          { path: "add_blog", element: <AddBlog /> },
          { path: "blog", element: <BlogPage /> },
          { path: "update_blog/:id", element: <UpdateBlog /> },
          { path: "blog_gallery/:id", element: <BlogGalleryPage /> },

          { path: "api_provider", element: <ApiProviderPage /> },
          { path: "api_field", element: <ApiFieldPage /> },

          { path: "subscription", element: <SubscriptionPage /> },
          { path: "add_subscription", element: <AddSubscription /> },
          { path: "update_subscription/:id", element: <UpdateSubscription /> },



          { path: "plans", element: <PlanPage /> },
          { path: "add_plans", element: <AddPlan /> },
          { path: "update_plans/:id", element: <UpdatePlan /> },


          { path: "flight_suppliers", element: <FlightSuppliersPage /> },
          { path: "add_flight_suppliers", element: <AddFlightSuppliers /> },
          { path: "update_flight_suppliers/:id", element: <UpdateFlightSuppliers /> },

          { path: "hotel_suppliers", element: <HotelSuppliersPage /> },
          { path: "add_hotel_suppliers", element: <AddHotelSuppliers /> },
          { path: "update_hotel_suppliers/:id", element: <UpdateHotelSuppliers /> },








        ],
      },
    ],
  },

  { path: "*", element: <ErrorPage /> },
];
