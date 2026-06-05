// Admin Dashboard https://tailwindcomponents.com/component/dashboard-12
import { Sidebar, TopMenu } from '@/src/components';
import { CiBellOn, CiBookmarkCheck, CiChat1, CiLogout, CiMenuBurger, CiSearch } from 'react-icons/ci';

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-slate-100 overflow-y-scroll w-screen h-screen antialiased text-slate-900 selection:bg-blue-600 selection:text-white">
      <div className="flex flex-col relative w-screen">
        <Sidebar />          
        
        {/* Main Layout content - Contenido principal del Layout */}
        <div className="ml-auto mb-6 lg:w-[75%] xl:w-[80%] 2xl:w-[85%] min-h-screen">
                  
          <TopMenu />

          {/* TODO: Contenido en el Layout.tsx */}
          <div className="px-6 pt-6">

            {children}

          </div>
        </div>
      </div>
    </div>
  );
}
