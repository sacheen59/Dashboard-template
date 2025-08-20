import StatsCard from "../components/StatsCard";
import { ChevronDown, ChevronRight, Ellipsis } from "lucide-react";
import { customerData, progressData, statData } from "../../data";
import ChartContainer from "../components/ChartContainer";
import ProgressBar from "../components/ProgressBar";
import TransactionTable from "../components/TransactionTable";
import Customer from "../components/Customer";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <>
      {/* Welcome message */}
      <h4 className="text-[1.1rem] leading-[24px] tracking-[0.5px] font-[600]">
        Hey Sachin -{" "}
        <span className="font-[300] text-gray-color">
          {" "}
          here's what's haoppening with your store today
        </span>
      </h4>

      {/* Stats card */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          {statData.map((data) => {
            return (
              <StatsCard
                key={data.id}
                name={data.name}
                total={data.total}
                percentage={data.percentage}
              />
            );
          })}
        </div>
      </div>

      {/* Sales chart and Traffic sources section*/}
      <div className="my-6 flex gap-6">
        <div className="flex-[3] py-[1.1rem] px-[1.5rem] border-1 border-border-color rounded-lg">
          <ChartContainer />
        </div>
        <div className="flex-[1] py-[1.1rem] px-[1.5rem] border-1 border-border-color rounded-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-[500] tracking-[0.5px] leading-6">
              Traffic Sources
            </h3>
            <div className="flex items-center gap-[2px] cursor-pointer">
              <span className="text-base font-[300]">Last 7 Days</span>{" "}
              <ChevronDown size={20} strokeWidth={1} />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-7">
            {progressData.map((data) => (
              <ProgressBar
                key={data.id}
                name={data.name}
                value={data.value}
                percentage={data.percentage}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transaction and customers section  */}
      <div className="flex gap-6">
        <div className="flex-[3] py-[1.1rem] px-[1.5rem] border-1 border-border-color rounded-lg">
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-[500] leading-6 tracking-[0.5px]">
                Transactions
              </h3>
              <p className="text-sm text-gray-color leading-6 tracking-[0.6px] font-[300]">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <p className="flex items-center gap-0.5 text-primary cursor-pointer ">
              <Link
                to="/transactions"
                className="text-base tracking-[0.5px] font-[400]"
              >
                See All Transactions
              </Link>{" "}
              <ChevronRight size={20} strokeWidth={2} />
            </p>
          </div>
          <TransactionTable />
        </div>
        <div className="flex-[1] py-[1.1rem] px-[1.5rem] border-1 border-border-color rounded-lg">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-[500] leading-6 tracking-[0.5px]">
              Recent Customers
            </h3>
            <p className="text-sm text-gray-color leading-6 tracking-[0.6px] font-[300]">
              Lorem ipsum dolor sit.
            </p>
          </div>
          <div>
            {customerData.map((customer) => (
              <Customer
                key={customer.id}
                image={customer.image}
                name={customer.name}
                email={customer.email}
                city={customer.city}
                susbscriptionPrice={customer.susbscriptionPrice}
              />
            ))}
          </div>
          <div>
            <p className="flex items-center gap-1 text-gray-color cursor-pointer ">
              <Link
                to={"/customers"}
                className="text-md tracking-[0.5px] font-[400]"
              >
                See All Customers
              </Link>{" "}
              <ChevronRight size={18} strokeWidth={2} />
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
