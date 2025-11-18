using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DiaMate.Data.models
{
    public class LabTest
    {
        [Key]
        public int TestId { get; set; }

        [Required,ForeignKey(nameof(Patient))]
        public int PatientId { get; set; }

        
        public Patient Patient { get; set; }

        [MaxLength(150)]
        public string TestName { get; set; }

        [MaxLength(500)]
        public double Result_value { get; set; }

        [MaxLength(50)]
        public string NormalRange { get; set; }

        public string? Notes { get; set; }

        public DateTime TestDate { get; set; }= DateTime.Now;

        public byte[] Report_Image { get; set; }
    }
}
