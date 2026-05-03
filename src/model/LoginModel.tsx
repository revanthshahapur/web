"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Users, UserCog } from "lucide-react";
import { Link } from "react-router-dom";

const LoginModel = ({ isOpen, setIsOpen }) => {
  const handleClose = () => setIsOpen(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px] md:max-w-[850px] p-8 rounded-2xl bg-white">

        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-[#0A1E3D]">
            Select Your Portal
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col md:flex-row gap-6">

          {/* Admin — same origin as school site; SMS dev server is proxied at /sms */}
          <PortalCard
            icon={<UserCog className="w-16 h-16 text-[#8B6914]" />}
            title="Admin Portal"
            description="Manage student data, analytics, and operations."
            linkTo="/sms/login"
            buttonText="Login as Admin"
            onClose={handleClose}
          />

          {/* Parent */}
          <PortalCard
            icon={<Users className="w-16 h-16 text-[#8B6914]" />}
            title="Parent Portal"
            description="Check progress, fees, and updates."
            linkTo="/parent-login"
            buttonText="Login as Parent"
            onClose={handleClose}
          />

        </div>
      </DialogContent>
    </Dialog>
  );
};

const PortalCard = ({ icon, title, description, linkTo, buttonText, onClose }) => {
  const isExternalNavigation = linkTo.startsWith("/sms/");

  return (
    <div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl shadow-md w-full">

      {icon}

      <h3 className="text-xl font-bold mt-3">{title}</h3>
      <p className="text-sm text-gray-600 text-center mb-4">{description}</p>

      {isExternalNavigation ? (
        <a href={linkTo} onClick={onClose} className="w-full">
          <Button className="w-full">{buttonText}</Button>
        </a>
      ) : (
        <Link to={linkTo} onClick={onClose} className="w-full">
          <Button className="w-full">{buttonText}</Button>
        </Link>
      )}

    </div>
  );
};

export default LoginModel;