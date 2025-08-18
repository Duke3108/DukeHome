import menu from "@/components/headers/menu";
import navigation from "@/components/headers/Navigation";
import { Login } from "@/components/logins";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { navItems } from "@/lib/classnames";
import { cn } from "@/lib/utils";
import useMeStore from "@/zustand/useMeStore";
import { LogOut } from "lucide-react";
import React, { Fragment, useCallback, useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isShowDialog, setIsShowDialog] = useState(false)
  const { user, logout } = useMeStore()

  const onCloseDialog = useCallback(() => {
    setIsShowDialog(false)
  },[])
  return (
    <div className="flex items-center h-24 p-4 shadow">
      <div className="flex items-center justify-between w-full gap-6">
        <Link
        to="/"
        className="text-5xl font-bold tracking-widest text-red-500 text-shadow"
      >
        DUKE HOME
      </Link>
      <NavigationMenu>
        <NavigationMenuList>
          {navigation.map((item, index) => (
            <Fragment key={index}>
              {item.hasSub && (
                <NavigationMenuItem>
                  <NavigationMenuTrigger>{item.name}</NavigationMenuTrigger>
                  <NavigationMenuContent className="grid grid-cols-2 p-4 min-w-96">
                    {item.subs.map((subItem, subIndex) => (
                      <NavigationMenuLink
                        key={subIndex}
                        className={cn(navItems)}
                      >
                        {subItem.name}
                      </NavigationMenuLink>
                    ))}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              )}
              {!item.hasSub && (
                <NavigationMenuItem>
                  <NavigationMenuLink className={cn("text-sm font-medium")}>
                    {item.name}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )}
            </Fragment>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <div className="flex items-center gap-4">
        {!user ? (
          <Dialog open={isShowDialog} onOpenChange={setIsShowDialog}>
            <DialogTrigger asChild>
              <Button onClick={() => setIsShowDialog(true)}>Đăng nhập / Đăng ký</Button>
            </DialogTrigger>
            <DialogContent showCloseButton={false} className={"min-w-[800px] p-0"}>
              <DialogHeader>
                <DialogDescription></DialogDescription>
                <DialogTitle></DialogTitle>
                <Login onClose={onCloseDialog} />
              </DialogHeader>
            </DialogContent>
          </Dialog>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant={'dropdown'} size={'lg'}>
                {user.fullname}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {menu.map((item, index) => (
                <DropdownMenuItem key={index}>
                  <Link to={item.path} className="flex items-center gap-2 text-sm font-medium">
                  {item.icon}
                  {item.label}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem onClick={() => logout()} className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <LogOut size={16} />
                <span>Đăng xuất</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      }
        <Button variant={'outline'} size={'lg'} className="text-sm font-medium">
          Đăng tin
        </Button>
      </div>
      </div>
    </div>
  );
};

export default Header;
