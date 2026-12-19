using Capstone.DAL.Models;
using Microsoft.EntityFrameworkCore;

namespace Capstone.DAL.Repository
{
    public class Repository : IRepository
    {
        private readonly HelpDeskDbContext _context;

        public Repository(HelpDeskDbContext context)
        {
            _context = context;
        }

        public bool Authenticate(User user)
        {
            return _context.Users.Any(u => 
            u.UserName == user.UserName &&
            u.Password == user.Password);
        }

        public User GetUser(string userName)
        {
            return _context.Users
                .Include(u => u.Role)
                .FirstOrDefault(u => u.UserName == userName);
        }

        public List<ServiceRequest> ViewRequests()
        {
            return _context.ServiceRequests
                .Include(r => r.Status)
                .ToList();
        }

        public List<ServiceRequest> ViewRequests(string userName)
        {
            var normalizedUserName = userName.Trim().ToLower();

            return _context.ServiceRequests
                .Include(r => r.Status)
                .Where(r => r.RaisedBy != null && r.RaisedBy.Trim().ToLower() == normalizedUserName)
                .ToList();
        }

        public int RaiseRequest(ServiceRequest newRequest)
        {
            newRequest.RaisedOn = DateTime.Now;
            _context.ServiceRequests.Add(newRequest);
            _context.SaveChanges();
            return newRequest.RequestId;
        }

        public ServiceRequest GetRequestById(int requestid)
        {
            return _context.ServiceRequests
                .Include(r => r.Status)
                .FirstOrDefault(r => r.RequestId == requestid);
        }

        public bool ReOpenRequest(ServiceRequest request)
        {
            var existingRequest = _context.ServiceRequests
                .FirstOrDefault(r => r.RequestId == request.RequestId);

            if (existingRequest == null)
            {
                return false;
            }
            existingRequest.Justification = request.Justification;
            existingRequest.ReqStatus = 1;

            _context.SaveChanges();

            return true;
        }

        public List<ServiceRequest> GetRequestBySP(string userName)
        {
            return _context.ServiceRequests
                .Include(r => r.Status)
                .Where(r => r.RaisedBy == userName)
                .ToList();
        }

        public bool CloseRequest(int requestId)
        {
            var request = _context.ServiceRequests
                .FirstOrDefault(r => r.RequestId == requestId);

            if (request == null)
            {
                return false;
            }
            request.ReqStatus = 2;
            _context.SaveChanges();
            return true;
        }

        public bool DeleteRequest(int requestId)
        {
            var request = _context.ServiceRequests
                .FirstOrDefault(r => r.RequestId == requestId);

            if (request == null)
            {
                return false;
            }

            _context.ServiceRequests.Remove(request);
            _context.SaveChanges();
            return true;
        }

        public bool UpdateRequest(ServiceRequest request)
        {
            var existingRequest = _context.ServiceRequests
                .FirstOrDefault(r => r.RequestId == request.RequestId);

            if (existingRequest == null)
            {
                return false;
            }

            existingRequest.Description = request.Description;
            existingRequest.Details = request.Details;
            existingRequest.Justification = request.Justification;

            _context.SaveChanges();

            return true;
        }
    }
}